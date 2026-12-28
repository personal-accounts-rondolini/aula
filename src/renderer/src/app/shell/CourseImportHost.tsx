// Selector de archivo `.aulapack` y diálogo de duplicados para importar cursos desde el navegador (propietario).
import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, Dialog, toast } from '@renderer/design'
import { api } from '@renderer/lib/api'
import { IMPORT_COURSE_EVENT, importRemotePack, uploadRemotePack } from '@renderer/lib/remoteImport'
import { navigate } from '../router'

interface DuplicatePrompt {
  uploadId: string
  existing: { id: string; title: string }
}

export function CourseImportHost() {
  const { t } = useTranslation(['course', 'common'])
  const inputRef = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [dup, setDup] = useState<DuplicatePrompt | null>(null)
  const [resolving, setResolving] = useState<'keepBoth' | 'replace' | null>(null)

  useEffect(() => {
    if (!api.owner) return
    const openPicker = () => {
      if (busy || resolving) return
      const input = inputRef.current
      if (!input) return
      input.value = ''
      input.click()
    }
    window.addEventListener(IMPORT_COURSE_EVENT, openPicker)
    return () => window.removeEventListener(IMPORT_COURSE_EVENT, openPicker)
  }, [busy, resolving])

  if (!api.owner) return null

  const onFileChosen = async (file: File | undefined) => {
    if (!file) return
    setBusy(true)
    try {
      const uploadId = await uploadRemotePack(file)
      const res = await importRemotePack(uploadId)
      if (res.status === 'duplicate') {
        setDup({ uploadId: res.uploadId, existing: res.existing })
        return
      }
      toast.success(t('course:importDialog.done'))
      navigate({ name: 'course', id: res.id })
    } catch (e) {
      toast.error(t('course:importDialog.failed'), e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  const resolve = async (choice: 'keepBoth' | 'replace') => {
    if (!dup) return
    setResolving(choice)
    try {
      const res = await importRemotePack(dup.uploadId, choice)
      if (res.status === 'imported') {
        setDup(null)
        toast.success(t('course:importDialog.done'))
        navigate({ name: 'course', id: res.id })
      }
    } catch (e) {
      toast.error(t('course:importDialog.failed'), e instanceof Error ? e.message : String(e))
    } finally {
      setResolving(null)
    }
  }

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept=".aulapack,.zip"
        className="hidden"
        onChange={(e) => void onFileChosen(e.target.files?.[0])}
      />
      <Dialog
        open={dup !== null}
        onClose={() => { if (!resolving) setDup(null) }}
        size="sm"
        title={dup ? t('course:importDialog.duplicateTitle', { title: dup.existing.title }) : ''}
        description={t('course:importDialog.duplicateBody')}
        footer={
          <>
            <Button variant="secondary" disabled={!!resolving} onClick={() => setDup(null)}>
              {t('common:actions.cancel')}
            </Button>
            <Button variant="secondary" loading={resolving === 'keepBoth'} disabled={!!resolving && resolving !== 'keepBoth'} onClick={() => void resolve('keepBoth')}>
              {t('course:importDialog.keepBoth')}
            </Button>
            <Button variant="primary" loading={resolving === 'replace'} disabled={!!resolving && resolving !== 'replace'} onClick={() => void resolve('replace')}>
              {t('course:importDialog.replace')}
            </Button>
          </>
        }
      />
    </>
  )
}
