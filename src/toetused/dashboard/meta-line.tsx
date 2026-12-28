import { Separator, Text, type TextProps } from '@tedi-design-system/react/tedi';
import { Fragment } from 'react';

interface MetaLineProps {
  items: string[];
  modifiers?: TextProps['modifiers'];
  color?: TextProps['color'];
}

export const MetaLine = ({ items, modifiers, color = 'secondary' }: Readonly<MetaLineProps>) => (
  <Text color={color} modifiers={modifiers}>
    {items.map((item, index) => (
      <Fragment key={item}>
        {index > 0 && (
          <Separator
            variant="dot-only"
            dotSize="small"
            color="secondary"
            spacing={{ left: 0.5, right: 0.5 }}
            element="span"
          />
        )}
        {item}
      </Fragment>
    ))}
  </Text>
);
