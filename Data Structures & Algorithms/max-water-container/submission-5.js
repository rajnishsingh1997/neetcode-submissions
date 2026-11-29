class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let res = 0;
        let left = 0;
        let right = heights.length - 1;
        while (left < right) {
            let height = Math.min(heights[left], heights[right]);
            let width = right - left;
            if (heights[left] > heights[right]) {
                right--;
            } else {
                left++;
            }
            res = Math.max(res, height * width);
        }
        return res;
    }
}
