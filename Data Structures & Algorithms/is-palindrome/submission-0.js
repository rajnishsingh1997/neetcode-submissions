class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s = s.toLowerCase().replace(/[^a-z0-9]/g, "");

        let charArray = s.split("");
        let left = 0;
        let right = charArray.length - 1;
        while (left <= right) {
            if (charArray[left] !== charArray[right]) {
                return false;
            } else {
                left++;
                right--;
            }
        }
        return true;
    }
}
