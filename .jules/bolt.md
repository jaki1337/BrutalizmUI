## 2026-02-22 - Optimize Search component performance
**Learning:** Defining static data arrays (like documentation links) inside a React component causes redundant object recreation and potential spread operations on every render, increasing GC pressure and memory usage.
**Action:** Move static data structures outside the component or into dedicated data files to ensure they are created once at module load time.
