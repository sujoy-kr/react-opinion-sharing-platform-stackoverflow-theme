import { use } from 'react'
import { OpinionsContext } from '../store/opinions-context'
import { useOptimistic } from 'react'
import { useActionState } from 'react'

export function Opinion({ opinion: { id, title, body, userName, votes } }) {
    const { upvoteOpinion, downvoteOpinion } = use(OpinionsContext)

    const [optimisticVotes, setVotesOptimistically] = useOptimistic(
        votes,
        (prev, mode) => {
            if (mode === 'up') return prev + 1
            if (mode === 'down') return prev - 1
            return prev
        }
    )

    async function upvoteAction() {
        setVotesOptimistically('up')
        await upvoteOpinion(id)
    }

    async function downvoteAction() {
        setVotesOptimistically('down')
        await downvoteOpinion(id)
    }

    const [upvoteState, upvoteFormAction, isUpvotePending] = useActionState(
        upvoteAction,
        null
    )
    const [downvoteState, downvoteFormAction, isDownvotePending] =
        useActionState(downvoteAction, null)

    return (
        <article>
            {/* Left Column: Voting */}
            <div className='vote-container'>
                <form action={upvoteFormAction}>
                    <button disabled={isUpvotePending} type='submit'>
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        >
                            <path d='M18 15l-6-6-6 6' />
                        </svg>
                    </button>
                </form>

                <span>{optimisticVotes}</span>

                <form action={downvoteFormAction}>
                    <button disabled={isDownvotePending} type='submit'>
                        <svg
                            xmlns='http://www.w3.org/2000/svg'
                            viewBox='0 0 24 24'
                            fill='none'
                            stroke='currentColor'
                            strokeLinecap='round'
                            strokeLinejoin='round'
                        >
                            <path d='M6 9l6 6 6-6' />
                        </svg>
                    </button>
                </form>
            </div>

            <div className='opinion-content'>
                <header>
                    <h3>{title}</h3>
                </header>
                <p className='opinion-body'>{body}</p>
                <div className='opinion-meta'>
                    <span className='user-tag'>
                        asked by <strong>{userName}</strong>
                    </span>
                </div>
            </div>
        </article>
    )
}
