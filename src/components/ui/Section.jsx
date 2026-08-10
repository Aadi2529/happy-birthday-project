export default function Section({ className = '', as: Tag = 'section', children, ...props }) {
  return (
    <Tag className={`section ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}
