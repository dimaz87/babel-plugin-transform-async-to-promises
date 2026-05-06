const functions = f();

expect(await functions.returnAfterNestedAwait()).toBe(2);
