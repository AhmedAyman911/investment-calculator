import { calculateInvestmentResults, formatter } from "../util/investment.js";
export default function Results({ input }) {
    const Results = calculateInvestmentResults(input);
    const initialInvestment = Results[0].valueEndOfYear - Results[0].interest - Results[0].annualInvestment;
    return (
        <>
            <table id="result">
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Invesment Value</th>
                        <th>Intrest(Year)</th>
                        <th>Total Intrest</th>
                        <th>Invested Capital</th>
                    </tr>
                </thead>
                <tbody>
                    {Results.map((item) => {
                        const totalIntrest = item.valueEndOfYear - item.annualInvestment * item.year - initialInvestment;
                        const totalAmountInvested = item.valueEndOfYear - totalIntrest
                        return (
                            <tr key={item.year}>
                                <th>{item.year}</th>
                                <th>{formatter.format(item.valueEndOfYear)}</th>
                                <th>{formatter.format(item.interest)}</th>
                                <th>{formatter.format(totalIntrest)}</th>
                                <th>{formatter.format(totalAmountInvested)}</th>
                            </tr>)
                    })}
                </tbody>
            </table>
        </>
    );
}