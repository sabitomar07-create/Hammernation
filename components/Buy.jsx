'use client';
import { useState } from 'react';
import { useStore } from '@/lib/store';
import Button from './Button';
import SizePicker from './SizePicker';

/** Size selection plus add-to-bag, shared by quick view, product page and the builder. */
export default function Buy({ product, id }) {
  const { add } = useStore();
  const [size, setSize] = useState(null);
  const [warn, setWarn] = useState(false);
  const submit = () => {
    if (!size) return setWarn(true);
    add({ id: `${product.slug}-${size}-${product.key || ''}`, name: product.name, price: product.price, colorway: product.colorway, size });
  };
  return (
    <div>
      <p className={`mb-2 text-sm ${warn && !size ? 'text-flame' : 'text-steel'}`} role="status">{warn && !size ? 'Choose a size first.' : 'EU size'}</p>
      <SizePicker value={size} onChange={setSize} id={id} />
      <Button className="mt-4 w-full" onClick={submit}>Add to bag, ${product.price}</Button>
    </div>
  );
}
