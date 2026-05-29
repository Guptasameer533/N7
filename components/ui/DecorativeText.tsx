type Props = {
  text: string;
  gradientId: string;
  className?: string;
};

export default function DecorativeText({ text, gradientId, className }: Props) {
  return (
    <svg className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="1141" height="687" viewBox="0 0 1141 687" overflow="visible">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%" gradientTransform="rotate(16.53, 0.5, 0.5)">
          <stop offset="-5.68%" stopColor="#00B4FD" stopOpacity="0.5" />
          <stop offset="86.98%" stopColor="#003ACE" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <text x="0" y="573" fontFamily="Archivo, sans-serif" fontWeight="500" fontSize="572.63" fill="none" stroke={`url(#${gradientId})`} strokeWidth="1.59">{text}</text>
    </svg>
  );
}
