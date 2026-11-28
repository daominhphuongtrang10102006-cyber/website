import { useEffect, useState } from 'react';
import { useRouteContext } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { profileQuery } from './queries';
import { SEASONS, type Season } from './products';

export function useMyColor(): Season | null {
  const { user } = useRouteContext({ from: '__root__' });
  const { data } = useQuery({ ...profileQuery, enabled: !!user });
  const [local, setLocal] = useState<string | null>(null);
  useEffect(() => { setLocal(localStorage.getItem('litibox-color')); }, []);
  const v = data?.personalColor || local;
  return v && (SEASONS as string[]).includes(v) ? (v as Season) : null;
}
