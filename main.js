class HashMap {
    constructor(initialCapacity = 16, loadFactor = 0.75) {
        this.capacity = initialCapacity;
        console.log(this.capacity);
        this.loadFactor = loadFactor;
        console.log(this.loadFactor);
        this.buckets = new Array(this.capacity).fill(null);
        this.size = 0; // Number of stored keys
    }

    // Hash function to convert a string key into an index
    hash(key) {
        let hashCode = 0;
        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            // Apply modulo at each step to prevent integer overflow
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }
        return hashCode;
    }

    // Helper to get the correct bucket and potentially the key-value pair index within that bucket
    _getBucketAndIndex(key) {
        const index = this.hash(key);
         if (index < 0 || index >= this.buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }
        const bucket = this.buckets[index];
        if (bucket) {
            //console.log(bucket.length);
            for (let i = 0; i < bucket.length; i++) {
                if (bucket[i][0] === key) {
                    return { bucketIndex: index, pairIndex: i, bucket: bucket };
                }
            }
        }
        return { bucketIndex: index, pairIndex: -1, bucket: bucket };
    }

    // Grow the buckets when the load factor is exceeded
    _growBuckets() {
        const oldEntries = this.entries();
        this.capacity *= 2;
        console.log(this.capacity);
        this.buckets = new Array(this.capacity).fill(null);
        this.size = 0; // set() will increment this again

        for (const [key, value] of oldEntries) {
            this.set(key, value);
        }
    }

    // Public API Methods

    set(key, value) {
        const { bucketIndex, pairIndex } = this._getBucketAndIndex(key);

        if (pairIndex !== -1) {
            // Key already exists, overwrite value
            this.buckets[bucketIndex][pairIndex][1] = value;
            return;
        }

        // Key does not exist, add new entry
        if (!this.buckets[bucketIndex]) {
            this.buckets[bucketIndex] = [];
        }
        this.buckets[bucketIndex].push([key, value]);
        this.size++;

        console.log(this.size);
        console.log(this.capacity);
        console.log(this.loadFactor);

        // Check load factor and grow if necessary
        if (this.size / this.capacity > this.loadFactor) {
            console.log('ok');
            this._growBuckets();
        }
    }

    get(key) {
        const { pairIndex, bucket } = this._getBucketAndIndex(key);
        if (pairIndex !== -1) {
            return bucket[pairIndex][1];
        }
        return null;
    }

    has(key) {
        return this._getBucketAndIndex(key).pairIndex !== -1;
    }

    remove(key) {
        const { bucketIndex, pairIndex, bucket } = this._getBucketAndIndex(key);

        if (pairIndex !== -1) {
            // Remove the entry using splice
            bucket.splice(pairIndex, 1);
            this.size--;
            return true;
        }
        return false;
    }

    length() {
        return this.size;
    }

    clear() {
        this.buckets = new Array(this.capacity).fill(null);
        this.size = 0;
    }

    keys() {
        const keysArray = [];
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const [key, value] of bucket) {
                    keysArray.push(key);
                }
            }
        }
        return keysArray;
    }

    values() {
        const valuesArray = [];
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const [key, value] of bucket) {
                    valuesArray.push(value);
                }
            }
        }
        return valuesArray;
    }

    entries() {
        const entriesArray = [];
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const entry of bucket) {
                    entriesArray.push(entry);
                }
            }
        }
        return entriesArray;
    }
}

class HashSet {
    constructor(initialCapacity = 16, loadFactor = 0.75) {
        // Use HashMap internally, values will be dummy booleans
        this.map = new HashMap(initialCapacity, loadFactor);
    }

    add(key) {
        // We set a dummy value, the key is what matters
        this.map.set(key, true);
    }

    has(key) {
        return this.map.has(key);
    }

    remove(key) {
        return this.map.remove(key);
    }

    length() {
        return this.map.length();
    }

    clear() {
        this.map.clear();
    }

    keys() {
        // The keys of the map are the elements of the set
        return this.map.keys();
    }
}

module.exports = { HashMap, HashSet };