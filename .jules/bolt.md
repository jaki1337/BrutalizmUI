## 2025-03-24 - [Hoisting Static Data in Search]
**Learning:** Moving static configuration objects outside of the component render function prevents unnecessary re-allocations and can reduce the overhead of every render, especially when paired with removing redundant array spread operations on static data.
**Action:** Always check for static objects or arrays defined inside components and hoist them to the module level if they don't depend on props or state.
