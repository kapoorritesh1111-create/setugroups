import styles from '../styles/interior.module.css';

const title = {
  en: 'Teams using SETU Flow',
  hi: 'SETU Flow इस्तेमाल करने वाली टीमें',
  ka: 'გუნდები, რომლებიც SETU Flow-ს იყენებენ',
  ru: 'Команды, которые используют SETU Flow',
};

// These are the five approved names and original logo assets on the public SETU Flow site.
const clients = [
  ['Blue Orbit International', 'blue-orbit-international.jpg', 170, 38],
  ['Avanti Foods', 'avanti-foods.png', 80, 52],
  ['Wholesome Food', 'wholesome-food.png', 154, 52],
  ['Ash and Noir', 'ash-and-noir.png', 118, 52],
  ['Stark Packmate', 'stark-packmate-logo.webp', 256, 256],
];

export default function SetuFlowClientProof({locale}) {
  return <section className={styles.clientProof} aria-labelledby="flow-client-title">
    <div className={styles.wrap}>
      <h2 id="flow-client-title">{title[locale] ?? title.en}</h2>
      <ul className={styles.clientLogos}>
        {clients.map(([name,file,width,height]) => <li key={file}>
          <img src={`/clients/${file}`} width={width} height={height} alt={name} loading="lazy" decoding="async" />
        </li>)}
      </ul>
    </div>
  </section>;
}
