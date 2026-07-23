class ViolationEngine {

    constructor() {

        this.noPersonFrames = 0;
        this.multiplePersonFrames = 0;
        this.phoneFrames = 0;

        this.cooldowns = {};

    }

    process(predictions) {

        const violations = [];

        const persons = predictions.filter(
            p => p.class === "person" && p.score >= 0.5
        );

        const phones = predictions.filter(
            p => p.class === "cell phone" && p.score >= 0.5
        );

        // ---------- No Person ----------

        if (persons.length === 0) {
            this.noPersonFrames++;
        } else {
            this.noPersonFrames = 0;
        }

        if (this.noPersonFrames >= 3) {

            violations.push({
                type: "NO_PERSON",
                confidence: 1
            });

        }

        // ---------- Multiple Persons ----------

        if (persons.length > 1) {
            this.multiplePersonFrames++;
        } else {
            this.multiplePersonFrames = 0;
        }

        if (this.multiplePersonFrames >= 2) {

            violations.push({
                type: "MULTIPLE_PERSONS",
                confidence: Math.max(...persons.map(p => p.score))
            });

        }

        // ---------- Phone ----------

        if (phones.length > 0) {
            this.phoneFrames++;
        } else {
            this.phoneFrames = 0;
        }

        if (this.phoneFrames >= 2) {

            violations.push({
                type: "PHONE_DETECTED",
                confidence: phones[0].score
            });

        }

        return this.removeDuplicates(violations);

    }

    removeDuplicates(violations) {

        const now = Date.now();

        return violations.filter(v => {

            const lastTime = this.cooldowns[v.type] || 0;

            if (now - lastTime < 5000) {
                return false;
            }

            this.cooldowns[v.type] = now;

            return true;

        });

    }

}

export default ViolationEngine;