import { Text } from 'react-native';
import colors from '../constants/colors';
import typography from '../constants/typography';

const variants = {
  hero: typography.hero,
  title: typography.title,
  heading: typography.heading,
  cardTitle: typography.cardTitle,
  body: typography.body,
  bodyStrong: typography.bodyStrong,
  supporting: typography.supporting,
  button: typography.button,
  caption: typography.caption,
  label: typography.label,
};

export default function AppText({
  children,
  variant = 'body',
  color = colors.text,
  style,
  ...props
}) {
  return (
    <Text style={[variants[variant] || variants.body, { color }, style]} {...props}>
      {children}
    </Text>
  );
}
