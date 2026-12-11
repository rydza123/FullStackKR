import { useState } from 'react'

const anecdotes = [
  'If it hurts, do it more often.',
  'Adding manpower to a late software project makes it later!',
  'The first 90 percent of the code accounts for the first 90 percent of the development time... The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Premature optimization is the root of all evil.',
  'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
  'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
  'The only way to go fast, is to go well.',
]

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>

const App = () => {
  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0))

  const showRandomAnecdote = () => {
    setSelected((current) => {
      if (anecdotes.length === 1) return current
      let next = current
      while (next === current) next = Math.floor(Math.random() * anecdotes.length)
      return next
    })
  }

  const voteForAnecdote = () => {
    setVotes((currentVotes) => {
      const updatedVotes = [...currentVotes]
      updatedVotes[selected] += 1
      return updatedVotes
    })
  }

  const highestVoteCount = Math.max(...votes)
  const mostVotedAnecdote = votes.indexOf(highestVoteCount)

  return (
    <main>
      <h1>Anecdote of the day</h1>
      <p>{anecdotes[selected]}</p>
      <p>has {votes[selected]} votes</p>
      <Button onClick={voteForAnecdote} text="vote" />
      <Button onClick={showRandomAnecdote} text="next anecdote" />
      <h1>Anecdote with most votes</h1>
      {highestVoteCount === 0 ? <p>No votes yet</p> : (
        <><p>{anecdotes[mostVotedAnecdote]}</p><p>has {highestVoteCount} votes</p></>
      )}
    </main>
  )
}

export default App
