## 2025-05-14 - Unnecessary re-renders in Stars Grid
**Learning:** The Stars grid contains 40 complex SVG components. When the package manager is changed, the entire grid re-renders because the `command` state is held in the parent `StarsGrid` component and passed down to every `ShadcnBtn`.
**Action:** Decouple the package manager state using a React Context. Memoize the `StarCard` components so they only re-render if their specific data changes, while the `ShadcnBtn` can independently consume the updated command from context.
