import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from '../features/counter/counterSlice'
import '../styles/Counter.css'

function Counter() {
  const count = useSelector((state) => state.counter.value)
  const dispatch = useDispatch()

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Redux Toolkit Learning home">
          <span className="brand-mark">R</span>
          <span>Redux Toolkit Learning</span>
        </a>
        <span className="status"><span /> Ready to learn</span>
      </header>

      <section className="lesson">
        <p className="eyebrow">YOUR FIRST REDUX TOOLKIT APP</p>
        <h1>State, made simple.</h1>
        <p className="intro">
          This counter is powered by a Redux Toolkit slice and the React Redux store.
          Try the actions and follow the state as it changes.
        </p>

        <div className="counter-card">
          <div className="counter-heading">
            <div>
              <p className="label">COUNTER VALUE</p>
              <p className="hint">Managed in the Redux store</p>
            </div>
            <span className="slice-tag">counterSlice</span>
          </div>
          <output className="count" aria-live="polite">{count}</output>
          <div className="actions">
            <button className="button button-muted" onClick={() => dispatch(decrement())}>
              − <span>Decrement</span>
            </button>
            <button className="button button-primary" onClick={() => dispatch(increment())}>
              + <span>Increment</span>
            </button>
          </div>
          <button className="reset-button" onClick={() => dispatch(reset())}>
            Reset counter
          </button>
        </div>

        <div className="concepts">
          <article>
            <span className="concept-number">01</span>
            <h2>Slice</h2>
            <p>Reducers and actions together in one place.</p>
          </article>
          <article>
            <span className="concept-number">02</span>
            <h2>Store</h2>
            <p>A single source of truth for application state.</p>
          </article>
          <article>
            <span className="concept-number">03</span>
            <h2>Hooks</h2>
            <p>Read state and dispatch actions from React.</p>
          </article>
        </div>

        <button className="bonus-button" onClick={() => dispatch(incrementByAmount(5))}>
          Dispatch <code>incrementByAmount(5)</code>
          <span aria-hidden="true">→</span>
        </button>
      </section>

      <footer>Built with React + Redux Toolkit</footer>
    </main>
  )
}

export default Counter
