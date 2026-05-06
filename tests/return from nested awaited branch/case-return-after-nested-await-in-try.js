const functions = f();

expect(await functions.returnAfterNestedAwaitInTry()).toBe(2);
