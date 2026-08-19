import Card from './Card';
import { tools } from '../utils/data';

export default function ToolGrid() {
  return (
    <section aria-labelledby="tools-heading">
      <h2 id="tools-heading" className="section-heading">
        Toolbox
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {tools.map(({ name, icon, description }) => (
          <Card
            key={name}
            className="flex flex-col items-center justify-center gap-2 px-3 py-6 text-center"
          >
            <span className="text-3xl" aria-hidden>
              {icon}
            </span>
            <span className="text-sm font-medium text-slate-lightest">{name}</span>
            {description && (
              <span className="text-xs leading-snug text-slate">{description}</span>
            )}
          </Card>
        ))}
      </div>
    </section>
  );
}
