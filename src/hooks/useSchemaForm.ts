import type { StandardSchemaV1 } from '@standard-schema/spec'
import { useCallback, useState } from 'react'

export type FormErrors = Record<string, string[]>

interface SubmitLikeEvent {
  preventDefault: () => void
  currentTarget: HTMLFormElement
}

const getIssueKey = (issue: StandardSchemaV1.Issue): string => {
  const first = issue.path?.[0]
  const segment = typeof first === 'object' ? first.key : first
  return segment === undefined ? '' : String(segment)
}

export interface UseSchemaFormOptions<S extends StandardSchemaV1> {
  /**
   * The schema to be used for validation.
   */
  schema: S
  /**
   * Callback function to be called when the form is valid.
   */
  onValid: (data: StandardSchemaV1.InferOutput<S>) => void | Promise<void>
}

export const useSchemaForm = <S extends StandardSchemaV1>({
  schema,
  onValid
}: UseSchemaFormOptions<S>) => {
  const [validationErrors, setValidationErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = useCallback(
    async (e: SubmitLikeEvent) => {
      e.preventDefault()

      const formData = new FormData(e.currentTarget)
      const data: Record<string, FormDataEntryValue | FormDataEntryValue[]> = {}

      for (const key of new Set(formData.keys())) {
        const values = formData.getAll(key)
        data[key] = values.length > 1 ? values : values[0]
      }

      setIsSubmitting(true)
      try {
        const result = await schema['~standard'].validate(data)

        if (result.issues) {
          const fieldErrors: FormErrors = {}
          for (const issue of result.issues) {
            const key = getIssueKey(issue)

            if (!fieldErrors[key]) {
              fieldErrors[key] = []
            }

            fieldErrors[key].push(issue.message)
          }

          setValidationErrors(fieldErrors)
          return
        }

        setValidationErrors({})
        await onValid(result.value)
      } finally {
        setIsSubmitting(false)
      }
    },
    [schema, onValid]
  )

  return { onSubmit, validationErrors, setValidationErrors, isSubmitting }
}
