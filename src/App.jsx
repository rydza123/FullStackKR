import { useState } from 'react'

const Button = ({ onClick, text }) => (
  <button onClick={onClick}>{text}</button>
)

const StatisticLine = ({ text, value }) => (
  <tr>
    <td>{text}</td>
    <td>{value}</td>
  </tr>
)

const Statistics = ({ good, neutral, bad }) => {
  const total = good + neutral + bad

  if (total === 0) {
    return <p>No feedback given</p>
  }

  const average = (good - bad) / total
  const positive = (good / total) * 100

  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        <StatisticLine text="all" value={total} />
        <StatisticLine text="average" value={average} />
        <StatisticLine text="positive" value={`${positive} %`} />
      </tbody>
    </table>
  )
}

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

const App = () => {
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const [selected, setSelected] = useState(0)
  const [votes, setVotes] = useState(Array(anecdotes.length).fill(0))

  const showRandomAnecdote = () => {
    if (anecdotes.length === 1) {
      return
    }

    setSelected((current) => {
      let next = current
      while (next === current) {
        next = Math.floor(Math.random() * anecdotes.length)
      }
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
      <section>
        <h1>give feedback</h1>
        <Button onClick={() => setGood((current) => current + 1)} text="good" />
        <Button onClick={() => setNeutral((current) => current + 1)} text="neutral" />
        <Button onClick={() => setBad((current) => current + 1)} text="bad" />

        <h1>statistics</h1>
        <Statistics good={good} neutral={neutral} bad={bad} />
      </section>

      <section>
        <h1>Anecdotes</h1>
        <p>{anecdotes[selected]}</p>
        <p>has {votes[selected]} votes</p>
        <Button onClick={voteForAnecdote} text="vote" />
        <Button onClick={showRandomAnecdote} text="next anecdote" />

        <h1>Anecdote with most votes</h1>
        {highestVoteCount === 0 ? (
          <p>No votes yet</p>
        ) : (
          <>
            <p>{anecdotes[mostVotedAnecdote]}</p>
            <p>has {highestVoteCount} votes</p>
          </>
        )}
      </section>
    </main>
  )
}

export default App