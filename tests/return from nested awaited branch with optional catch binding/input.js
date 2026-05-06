() => {
    const unreachable = [];

    async function wait() {}

    async function one() {
        await wait();

        return 1;
    }

    async function returnFromSwitchCaseInTry() {
        try {
            const result = await one();

            switch (result) {
                case 1: {
                    await wait();

                    const value = 2;

                    return value;
                }
            }

            unreachable.push("returnFromSwitchCaseInTry");
        } catch {
            return "caught";
        }

        return -1;
    }

    return {
        returnFromSwitchCaseInTry
    };
}
