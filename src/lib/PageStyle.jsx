// The artboard's frames reuse short class names with small differences between groups,
// so each page mounts its own stylesheet and removes it on navigation.
export default function PageStyle({ css }) {
  return <style>{css}</style>
}
