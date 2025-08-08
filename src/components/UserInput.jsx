import { useState } from "react"
export default function UserInput({HandleInput,userInput}) {

    return <section id="user-input">
        <div className="input-group">
            <p>
                <label> Intial Investments</label>
                <input type="number" value={userInput.initialInvestment} required onChange={(e) => HandleInput('initialInvestment', e.target.value)} />
            </p>
            <p>
                <label> Expected Return</label>
                <input type="number" value={userInput.expectedReturn} required onChange={(e) => HandleInput('expectedReturn', e.target.value)} />
            </p>
        </div>
        <div className="input-group">
            <p>
                <label> Annual Investments</label>
                <input type="number" required value={userInput.annualInvestment} onChange={(e) => HandleInput('annualInvestment', e.target.value)} />
            </p>
            <p>
                <label> Duration</label>
                <input type="number" min="1" required value={userInput.duration} onChange={(e) => HandleInput('duration', e.target.value)} />
            </p>
        </div>

    </section>

}