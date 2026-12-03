class Solution {
    ladderLength(beginWord, endWord, wordList) {
        const words = new Set(wordList);
        if (!words.has(endWord) || beginWord === endWord) {
            return 0;
        }

        // Count differing positions; stop early once it passes the limit.
        const hamming = (a, b, limit) => {
            let d = 0;
            for (let i = 0; i < a.length; i++) {
                if (a[i] !== b[i] && ++d > limit) return d;
            }
            return d;
        };

        let res = 0;
        const q = new Queue([beginWord]);

        while (!q.isEmpty()) {
            res++;
            const len = q.size();
            for (let i = 0; i < len; i++) {
                const node = q.pop();
                if (node === endWord) return res;

                // Neighbors = unvisited words exactly 1 char away.
                const next = [];
                for (const w of words) {
                    if (hamming(node, w, 1) === 1) next.push(w);
                }
                for (const w of next) {
                    q.push(w);
                    words.delete(w); // mark visited
                }
            }
        }
        return 0;
    }
}