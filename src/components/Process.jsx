import DrawIcon from './DrawIcon';
import { bigTitle } from './ui';
import { steps } from '../data/services';

export default function Process() {
  return (
    <section aria-labelledby="process-title" className="bg-paper text-dark py-24 md:py-32">
      <div className="max_padd_container">
        <h2 id="process-title" className={`${bigTitle} mb-10 md:mb-14`}>How it goes</h2>
        <ol className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-8 gap-y-11">
          {steps.map(([icon, title, text], i) => (
            <li key={title} className="group min-w-0">
              <DrawIcon icon={icon} stroke={1.1} className="-ml-1 w-14 h-14 md:w-20 md:h-20" />
              <h3 className="mt-6 md:mt-8 font-black text-lg min-[400px]:text-xl md:text-2xl">{i + 1}. {title}</h3>
              <p className="mt-2 text-dark/75 text-base md:text-[17px] leading-normal max-w-[34ch]">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
