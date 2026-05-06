() => {
    const unreachable = [];

    async function wait() {}

    async function one() {
        await wait();

        return 1;
    }

    async function two() {
        await wait();

        return 2;
    }

    async function returnAfterNestedAwait() {
        const result = await one();

        if (result === 1) {
            const value = await two();

            return value;
        }

        return -1;
    }

    async function returnAfterNestedAwaitInTry() {
        try {
            const result = await one();

            if (result === 1) {
                const value = await two();

                return value;
            }

            unreachable.push("returnAfterNestedAwaitInTry");
        } catch (error) {
            return "caught " + error.message;
        }

        return -1;
    }

    async function returnAfterIgnoredAwaitInTry() {
        try {
            const result = await one();

            if (result === 1) {
                await wait();

                const value = 2;

                return value;
            }

            unreachable.push("returnAfterIgnoredAwaitInTry");
        } catch (error) {
            return "caught " + error.message;
        }

        return -1;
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
        } catch (error) {
            return "caught " + error.message;
        }

        return -1;
    }

    return {
        returnAfterNestedAwait,
        returnAfterNestedAwaitInTry,
        returnAfterIgnoredAwaitInTry,
        returnFromSwitchCaseInTry
    };
}
