# color-contrast-check

Check WCAG 2.x color contrast ratios so text stays readable.
No network, no dependencies.

```js
import { checkContrast, bestTextOn } from 'color-contrast-check';
checkContrast('#777777', '#ffffff');
// { ratio: 4.48, aaNormal: false, aaLarge: true, aaaNormal: false, aaaLarge: false }
bestTextOn('#ffffff'); // '#000000'
```

Accepts `#rgb`, `#rrggbb`, and `rgb(r,g,b)`. AA needs 4.5:1 for normal
text and 3:1 for large text; AAA needs 7:1 and 4.5:1.

## Test

```bash
npm test
```

## License

MIT
