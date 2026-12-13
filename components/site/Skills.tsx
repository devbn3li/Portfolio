import { LAYER_TONE } from './Hero';
import LayerStack from './LayerStack';
import { LANGUAGES, LAYERS } from './content';

// What he can do, in the same three layers as the hero. Each part opens with
// a strip in its layer's colour, then the layer's name on the left and its
// skills on the right, one per row: the skill, then the tools or the proof.
// On a phone the strip becomes a slab that carries the layer's name, and the
// layers pile up as the page scrolls (LayerStack.tsx, and .layer in
// globals.css).
export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="pt-20 md:pt-28">
      <div className="wrap">
        <h2 id="skills-heading" className="reveal display m-0 text-[clamp(30px,3.6vw,50px)]">
          What I can do, layer by layer.
        </h2>
      </div>

      {LAYERS.map((layer) => (
        <article
          key={layer.id}
          id={layer.id}
          data-layer={layer.id}
          aria-labelledby={`${layer.id}-heading`}
          className="layer md:mt-16"
        >
          <div aria-hidden className={`layer-strip h-5 ${LAYER_TONE[layer.id].ground}`} />
          <div className="wrap grid gap-x-10 gap-y-6 pt-8 md:grid-cols-12 md:pt-10">
            <h3
              id={`${layer.id}-heading`}
              className="layer-name reveal display m-0 text-[clamp(26px,2.7vw,38px)] md:col-span-4"
            >
              {layer.name}
            </h3>
            <dl className="m-0 border-b border-ink/15 md:col-span-8">
              {layer.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="row grid gap-x-8 gap-y-1 border-t border-ink/15 py-[14px] sm:grid-cols-[13rem_1fr]"
                >
                  <dt className="font-extrabold">{skill.name}</dt>
                  <dd className="m-0">{skill.detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      ))}

      <div className="layer-after wrap md:mt-16">
        <p className="m-0 grid gap-x-10 gap-y-1 border-t-2 border-ink pt-6 md:grid-cols-12">
          <span className="font-extrabold md:col-span-4">Languages</span>
          <span className="md:col-span-8">{LANGUAGES.join(', ')}</span>
        </p>
      </div>
      <LayerStack target="skills" />
    </section>
  );
}
