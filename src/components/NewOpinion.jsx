import { use, useEffect, useRef } from 'react'
import { useActionState } from 'react'
import { OpinionsContext } from '../store/opinions-context'
import FormSubmitButton from './FormSubmitButton'

export function NewOpinion() {
    const { addOpinion } = use(OpinionsContext)
    const formRef = useRef(null)

    async function shareOpinionAction(prevState, formData) {
        const title = formData.get('title')
        const body = formData.get('body')
        const userName = formData.get('userName')

        let errors = []

        if (title.trim().length < 5) {
            errors.push('Title must be at least five characters long.')
        }

        if (body.trim().length < 10 || body.trim().length > 300) {
            errors.push('Opinion must be between 10 and 300 characters long.')
        }

        if (!userName.trim()) {
            errors.push('Please provide your name.')
        }

        if (errors.length > 0) {
            return {
                errors,
                enteredValues: {
                    title,
                    body,
                    userName,
                },
                success: false,
            }
        }

        await addOpinion({ title, body, userName })

        return { errors: null, success: true }
    }

    const [formState, formAction] = useActionState(shareOpinionAction, {
        errors: null,
        success: false,
    })

    useEffect(() => {
        if (formState.success) {
            formRef.current?.reset()
        }
    }, [formState.success])

    return (
        <div id='new-opinion'>
            <h2>Share your opinion!</h2>
            <form action={formAction} ref={formRef}>
                <div className='control-row'>
                    <p className='control'>
                        <label htmlFor='userName'>Your Name</label>
                        <input
                            type='text'
                            id='userName'
                            name='userName'
                            defaultValue={formState.enteredValues?.userName}
                        />
                    </p>

                    <p className='control'>
                        <label htmlFor='title'>Title</label>
                        <input
                            type='text'
                            id='title'
                            name='title'
                            defaultValue={formState.enteredValues?.title}
                        />
                    </p>
                </div>
                <p className='control'>
                    <label htmlFor='body'>Your Opinion</label>
                    <textarea
                        id='body'
                        name='body'
                        rows={5}
                        defaultValue={formState.enteredValues?.body}
                    ></textarea>
                </p>

                {formState.errors && (
                    <ul className='errors'>
                        {formState.errors.map((error) => (
                            <li key={error}>{error}</li>
                        ))}
                    </ul>
                )}

                <FormSubmitButton />
            </form>
        </div>
    )
}
