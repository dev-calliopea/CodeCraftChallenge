function mapJudge0Status(response, expectedOutput) {
    const statusDesc = response.data.status?.description || "";
    let result = "";
    let error = null;
    let shouldBreak = false;

    if (statusDesc === "Compilation Error") {
        result = "Compilation Error";
        error = response.data.stderr;
        shouldBreak = true;
    } else if (statusDesc.startsWith("Runtime Error")) {
        result = "Runtime Error";
        error = response.data.stderr;
        shouldBreak = true;
    } else if (statusDesc === "Time Limit Exceeded") {
        result = "Time Limit Exceeded";
        error = response.data.stderr;
        shouldBreak = true;
    } else {
        const expected = (expectedOutput || '').trim();
        const actual = Buffer.from(response.data.stdout || '', 'base64').toString('utf-8').trim();
        result = expected === actual ? "Accepted" : "Wrong Answer";
    }

    return { result, error, shouldBreak };
}
module.exports = { mapJudge0Status };