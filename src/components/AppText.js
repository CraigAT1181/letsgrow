import { Text } from 'react-native';
import colors from '../constants/colors';
import typography from '../constants/typography';

const variants = {
  hero: typography.hero,
  title: typography.title,
  heading: typography.heading,
  body: typography.body,
  bodyStrong: typography.bodyStrong,
  button: typography.button,
  caption: typography.caption,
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
