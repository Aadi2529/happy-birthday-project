export default function Container({ className = '', as: Tag = 'div', children, ...props }) {
  return (
    <Tag className={`container ${className}`.trim()} {...props}>
      {children}
    </Tag>
  );
}
