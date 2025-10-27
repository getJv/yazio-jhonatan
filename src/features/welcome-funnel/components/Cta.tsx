export type CtaPros = {
  type: string;
};

export function Cta({ type }: CtaPros) {
  return <div className="w-full text-center mt-6 text-slate-700">{type}</div>;
}
