/* Keeps numbers, prices, dates and times LTR inside Hebrew text. */
export default function Num({ children, className = '' }) {
  return (
    <bdi dir="ltr" className={className}>
      {children}
    </bdi>
  )
}
