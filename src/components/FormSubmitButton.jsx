import { useFormStatus } from 'react-dom'

const FormSubmitButton = () => {
    const { pending } = useFormStatus()
    return (
        <p className='actions'>
            <button disabled={pending} type='submit'>
                {pending ? 'Posting...' : 'Post Your Opinion'}
            </button>
        </p>
    )
}

export default FormSubmitButton
