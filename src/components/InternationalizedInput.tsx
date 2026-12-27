import type {PortableTextBlock} from '@portabletext/editor'
import {
  TabList,
  Tab,
  TabPanel,
  Stack,
  TextInput,
  TextArea,
  Box,
  Text,
  Flex,
  Spinner,
} from '@sanity/ui'
import {useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {insert, set, setIfMissing, unset, type ArrayOfObjectsInputProps} from 'sanity'
import {
  FieldPresence,
  FormFieldValidationStatus,
} from 'sanity/_dangerously_use_private_internals_that_do_not_follow_semver/lazy'
import {useTranslation} from 'sanity/i18n'

import {I18N_NAMESPACE} from '../i18n'
import {
  BLOCK_CONTENT_TYPE_CONFIG,
  getBlockContentConfig,
  resolveBlockContentConfig,
} from '../lib/blockContentConfig'
import {groupByLanguage} from '../lib/localeMarkers'
import {hasContent} from '../lib/translationCore'
import {useLanguageSettings} from '../lib/useLanguageSettings'
import {PortableTextTabEditor} from './PortableTextTabEditor'

// Fallback for an `autoI18n.blockContent` schema type that somehow reaches the input
// without its options (a field overriding `options` whose parent chain is not
// exposed). Resolved once, so the editor's per-configuration cache keeps working.
const blockContentFallbackConfig = resolveBlockContentConfig(BLOCK_CONTENT_TYPE_CONFIG)

interface LocaleValue {
  _key: string
  _type: string
  value?: string | PortableTextBlock[]
  sourceHash?: string
}

/**
 * Custom input for the 'autoI18n.string' / 'autoI18n.text' / 'autoI18n.blockContent'
 * fields, and for rich-text types made with defineInternationalizedBlockContent.
 * Renders one tab per language configured in autoI18n.languageSettings and
 * guarantees that every item's _key is the right language code.
 */
export function InternationalizedInput(props: ArrayOfObjectsInputProps<LocaleValue>) {
  const {value, onChange, schemaType, readOnly, elementProps, validation, presence} = props
  const {status, languages} = useLanguageSettings()
  const {t} = useTranslation(I18N_NAMESPACE)
  const [selectedLang, setSelectedLang] = useState<string | null>(null)

  // Which _keys already exist in the array. Updated optimistically by
  // handleChangeFor and REBUILT — not merely extended — from every value the form
  // hands back.
  //
  // The optimistic update is needed because the Portable Text editor can emit
  // several onChange calls for a single typed character before React propagates the
  // updated `value` prop. Reading item existence from `value` at that moment would
  // insert several items sharing one _key instead of updating the one just created.
  //
  // The rebuild covers the opposite case: after a "discard changes" the array is
  // empty again but the ref is not, and a set() against a missing item is a silent
  // no-op — the user typed and nothing was saved.
  const knownKeysRef = useRef<Set<string>>(new Set())
  useEffect(() => {
    knownKeysRef.current = new Set((value || []).map((item) => item._key))
  }, [value])

  // The active tab is DERIVED during render rather than synchronised through an
  // effect: until the user picks one it follows the source language, and a pick
  // lapses on its own if that language is removed from the settings. Doing it with
  // useEffect + setState would cost an extra render on every mount and leave state
  // that can keep pointing at a language which no longer exists.
  const defaultLang = languages.find((l) => l.isDefault)?.code || languages[0]?.code || null
  const activeLang =
    selectedLang && languages.some((l) => l.code === selectedLang) ? selectedLang : defaultLang

  const getRawValueFor = useCallback(
    (langCode: string) => value?.find((item) => item._key === langCode)?.value,
    [value],
  )

  const getStringValueFor = useCallback(
    (langCode: string): string => {
      const raw = getRawValueFor(langCode)
      return typeof raw === 'string' ? raw : ''
    },
    [getRawValueFor],
  )

  const getBlocksValueFor = useCallback(
    (langCode: string): PortableTextBlock[] => {
      const raw = getRawValueFor(langCode)
      return Array.isArray(raw) ? raw : []
    },
    [getRawValueFor],
  )

  // `sourceHash` changes ONLY when automatic translation rewrites this item, never
  // when the user types by hand (handleChangeFor touches `value` alone). It is used
  // as a `key` below to force the Portable Text editor to remount when a translation
  // arrives from outside — otherwise, with the tab already open, the editor would go
  // on showing the old text: @portabletext/editor reads `initialValue` at mount only,
  // not on every change of the `value` prop.
  const getSourceHashFor = useCallback(
    (langCode: string) => value?.find((item) => item._key === langCode)?.sourceHash,
    [value],
  )

  const handleChangeFor = useCallback(
    (langCode: string, nextValue: string | PortableTextBlock[]) => {
      if (readOnly) return
      // Emptying a language removes its item instead of storing "" (or a paragraph
      // with no text). An empty item still has a `_key`, so queries that look for
      // translated languages would count it, and a stale `sourceHash` would stay
      // attached to nothing. An empty value for a language that has no item yet (the
      // rich-text editor can emit one when the tab opens) is not written at all.
      if (!hasContent(nextValue)) {
        if (knownKeysRef.current.has(langCode)) {
          knownKeysRef.current.delete(langCode)
          onChange(unset([{_key: langCode}]))
        }
        return
      }
      // Targeted patches on the single item instead of rebuilding and rewriting the
      // whole array — see the knownKeysRef comment above for why "does it exist
      // already?" is answered by the ref rather than by the `value` prop.
      if (knownKeysRef.current.has(langCode)) {
        onChange(set(nextValue, [{_key: langCode}, 'value']))
      } else {
        knownKeysRef.current.add(langCode)
        onChange([
          setIfMissing([]),
          insert([{_key: langCode, _type: 'localeValue', value: nextValue}], 'after', [-1]),
        ])
      }
    },
    [onChange, readOnly],
  )

  const langCodes = useMemo(() => languages.map((lang) => lang.code), [languages])

  const validationByLang = useMemo(
    () => groupByLanguage(validation, langCodes),
    [validation, langCodes],
  )
  const presenceByLang = useMemo(() => groupByLanguage(presence, langCodes), [presence, langCodes])

  if (status === 'loading') {
    return (
      <Flex padding={3} align="center" gap={2}>
        <Spinner muted />
        <Text size={1} muted>
          {t('input.loading')}
        </Text>
      </Flex>
    )
  }

  if (languages.length === 0) {
    return (
      <Box padding={3}>
        <Text size={1} muted>
          {status === 'error' ? t('input.load-error') : t('input.no-languages')}
        </Text>
      </Box>
    )
  }

  // Rich-text types carry their configuration in `options` (see
  // defineInternationalizedBlockContent); the plain variants are told apart by the
  // name createInternationalizedFieldType gives them.
  const blockContentConfig =
    getBlockContentConfig(schemaType) ??
    (schemaType.name.endsWith('.blockContent') ? blockContentFallbackConfig : undefined)
  const isBlockContent = blockContentConfig !== undefined
  const isMultiline = schemaType.name.endsWith('.text')

  const hasValueFor = (langCode: string): boolean => {
    if (isBlockContent) return getBlocksValueFor(langCode).length > 0
    return Boolean(getStringValueFor(langCode))
  }

  return (
    <Stack gap={1}>
      <TabList gap={1}>
        {languages.map((lang) => {
          const hasValue = hasValueFor(lang.code)
          const langValidation = validationByLang.get(lang.code) || []
          const hasError = langValidation.some((marker) => marker.level === 'error')

          return (
            <Tab
              key={lang.code}
              id={`${elementProps.id}-tab-${lang.code}`}
              aria-controls={`${elementProps.id}-panel-${lang.code}`}
              // The dot means "no content in this language", the triangle means a
              // validation error: two different states, two different markers, both
              // readable without opening the tab.
              label={`${lang.isDefault ? t('input.tab.source', {language: lang.label}) : lang.label}${hasError ? ' ⚠' : hasValue ? '' : ' ·'}`}
              selected={activeLang === lang.code}
              onClick={() => setSelectedLang(lang.code)}
            />
          )
        })}
      </TabList>

      {languages.map((lang) => {
        if (activeLang !== lang.code) return null

        const langValidation = validationByLang.get(lang.code) || []
        const langPresence = presenceByLang.get(lang.code) || []

        return (
          <TabPanel
            key={lang.code}
            id={`${elementProps.id}-panel-${lang.code}`}
            aria-labelledby={`${elementProps.id}-tab-${lang.code}`}
          >
            <Stack gap={2}>
              {langValidation.length > 0 || langPresence.length > 0 ? (
                <Flex align="center" justify="space-between" gap={2}>
                  <Box>
                    {langValidation.length > 0 ? (
                      <FormFieldValidationStatus validation={langValidation} fontSize={1} />
                    ) : null}
                  </Box>
                  {langPresence.length > 0 ? (
                    <FieldPresence presence={langPresence} maxAvatars={4} />
                  ) : null}
                </Flex>
              ) : null}

              {blockContentConfig ? (
                <PortableTextTabEditor
                  config={blockContentConfig}
                  key={`${lang.code}:${getSourceHashFor(lang.code) ?? ''}`}
                  value={getBlocksValueFor(lang.code)}
                  onChange={(blocks) => handleChangeFor(lang.code, blocks)}
                  placeholder={t('input.placeholder', {language: lang.label})}
                  readOnly={Boolean(readOnly)}
                />
              ) : isMultiline ? (
                <TextArea
                  {...elementProps}
                  rows={4}
                  readOnly={Boolean(readOnly)}
                  value={getStringValueFor(lang.code)}
                  onChange={(event) => handleChangeFor(lang.code, event.currentTarget.value)}
                  placeholder={t('input.placeholder', {language: lang.label})}
                />
              ) : (
                <TextInput
                  {...elementProps}
                  readOnly={Boolean(readOnly)}
                  value={getStringValueFor(lang.code)}
                  onChange={(event) => handleChangeFor(lang.code, event.currentTarget.value)}
                  placeholder={t('input.placeholder', {language: lang.label})}
                />
              )}
            </Stack>
          </TabPanel>
        )
      })}
    </Stack>
  )
}
