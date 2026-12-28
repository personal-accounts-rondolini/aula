import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { ConfirmDialog, toast } from '@renderer/design'
import { resetSkillInCourse } from '../study/data'

export interface ResetSkillTarget {
  id: string
  title: string
}

export function ResetSkillDialog({
  packId,
  target,
  onClose,
  onReset
}: {
  packId: string
  target: ResetSkillTarget | null
  onClose: () => void
  onReset?: () => void
}) {
  const { t } = useTranslation(['course', 'common'])
  const busy = useRef(false)

  const handleConfirm = async (): Promise<void> => {
    if (!target || busy.current) return
    busy.current = true
    const { id, title } = target
    onClose()
    try {
      await resetSkillInCourse(packId, id)
      onReset?.()
      toast.success(t('course:resetSkill.done', { topic: title }))
    } catch (err) {
      toast.error(t('course:resetSkill.failed'), err instanceof Error ? err.message : undefined)
    } finally {
      busy.current = false
    }
  }

  return (
    <ConfirmDialog
      danger
      open={!!target}
      onClose={onClose}
      onConfirm={() => void handleConfirm()}
      title={t('course:resetSkill.title')}
      description={t('course:resetSkill.body', { topic: target?.title ?? '' })}
      confirmLabel={t('course:resetSkill.confirm')}
      cancelLabel={t('common:actions.cancel')}
    />
  )
}
