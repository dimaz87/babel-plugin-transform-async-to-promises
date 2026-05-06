const functions = f();

expect(await functions.returnAfterIgnoredAwaitInTry()).toBe(2);
