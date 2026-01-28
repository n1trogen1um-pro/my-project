import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif mb-12">О нас</h1>
          
          <div className="space-y-8 text-lg md:text-xl font-light leading-relaxed text-muted-foreground">
            <p>
              Привет! Я студент, увлеченный веб-разработкой и дизайном. 
              Этот проект создан как часть экзаменационной работы, чтобы продемонстрировать навыки создания 
              современных, отзывчивых и эстетически приятных интерфейсов.
            </p>
            
            <p>
              Моя философия заключается в простоте. Я верю, что хороший дизайн должен быть незаметным, 
              помогая пользователю достигать своих целей без лишнего шума и отвлечений.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
              <div className="bg-secondary/50 p-8 rounded-2xl">
                <h3 className="text-2xl font-serif text-foreground mb-4">Навыки</h3>
                <ul className="space-y-2">
                  <li>— React & TypeScript</li>
                  <li>— Tailwind CSS</li>
                  <li>— UI/UX Design</li>
                  <li>— Backend Integration</li>
                </ul>
              </div>
              
              <div className="bg-secondary/50 p-8 rounded-2xl">
                <h3 className="text-2xl font-serif text-foreground mb-4">Инструменты</h3>
                <ul className="space-y-2">
                  <li>— VS Code</li>
                  <li>— Figma</li>
                  <li>— Git</li>
                  <li>— Node.js</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
