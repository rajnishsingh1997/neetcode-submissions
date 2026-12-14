/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        let len = 0;
        let curr = head;
        while (curr !== null) {
            len = len + 1;
            curr = curr.next;
        }
        if (len === n) return head.next; // FIX 1: removing the head
        let toLandOnNode = len - n - 1;
        
        let currentNode = head;
        while (toLandOnNode > 0) {
            toLandOnNode = toLandOnNode - 1;
            currentNode = currentNode.next;
        }
        let nodeToRemove = currentNode.next;
        currentNode.next = nodeToRemove.next;
        nodeToRemove.next = null;
        return head;
    }
}
