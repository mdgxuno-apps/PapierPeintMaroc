export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8] py-20 px-6">
      <div className="max-w-3xl mx-auto space-y-12">
        <div className="text-center">
          <h1 className="font-serif text-4xl md:text-5xl text-[#1A1A1A] mb-6">À Propos</h1>
          <p className="text-[#6b6560] text-lg leading-relaxed max-w-2xl mx-auto">
            Bienvenue chez Les Maîtres du Peint, votre destination en ligne pour le 
            papier peint panoramique au Maroc.
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-[#E8E4DC] space-y-8">
          <div>
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-4">Notre Histoire</h2>
            <p className="text-[#6b6560] text-sm leading-relaxed">
              Nés de la passion pour le design d&apos;intérieur et de la volonté d&apos;offrir des solutions 
              décoratives uniques, Les Maîtres du Peint s&apos;inscrivent dans une démarche de qualité 
              et d&apos;élégance. Nous sélectionnons méticuleusement et concevons des motifs qui 
              transforment vos murs en véritables œuvres d&apos;art.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-4">Notre Qualité</h2>
            <p className="text-[#6b6560] text-sm leading-relaxed mb-4">
              Chaque rouleau est imprimé avec le plus grand soin sur un papier intissé premium, 
              reconnu pour sa robustesse, sa finition mate élégante et sa facilité de pose. 
              Nos encres respectent l&apos;environnement et assurent un rendu des couleurs éclatant 
              et durable face aux rayons UV.
            </p>
            <ul className="list-disc list-inside text-[#6b6560] text-sm space-y-2">
              <li>Impression haute définition sur-mesure</li>
              <li>Papier intissé épais (résistant aux déchirures)</li>
              <li>Encres sans solvants, sans odeurs</li>
              <li>Pose bord à bord simplifiée</li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-4">Notre Service</h2>
            <p className="text-[#6b6560] text-sm leading-relaxed">
              Nous savons qu&apos;un projet de décoration est unique. C&apos;est pourquoi nous proposons 
              un recadrage sur mesure pour chaque intérieur. Que vous soyez à Casablanca ou dans 
              tout le Maroc, notre équipe est dédiée à la réussite de votre transformation murale, 
              en offrant, sur demande, des services d&apos;installation par des professionnels certifiés.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
