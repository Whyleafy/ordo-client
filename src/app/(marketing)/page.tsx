import { Button, Text } from "@/shared/ui";
import Image from "next/image";
import classes from "./page.module.scss";
import Arrow from "../../../public/icons/arrow-right.svg";
import IconHand from "../../../public/icons/icon-hand.svg";
import AirBnb from "../../../public/logos/airbnb-logo.svg";
import FitBit from "../../../public/logos/fitbit-logo.svg";
import Google from "../../../public/logos/google-logo.svg";
import Netflix from "../../../public/logos/netflix-logo.svg";
import Uber from "../../../public/logos/uber-logo.svg";
import Slack from "../../../public/logos/slack-logo.svg";
import Stars from "../../../public/icons/stars.svg";
import ActivityCircle from "../../../public/icons/activity-circle.svg";
import ChartBar from "../../../public/icons/chart-bar.svg";

import type { NextPage } from "next";

const icons = [
  { id: 1, icon: Slack },
  { id: 2, icon: Netflix },
  { id: 3, icon: FitBit },
  { id: 4, icon: Google },
  { id: 5, icon: AirBnb },
  { id: 6, icon: Uber },
];

const features = [
  {
    id: 1,
    icon: Stars,
    title: "ИИ-помощник по рабочим процессам",
    description:
      "Автоматизируйте задачи, прогнозируйте задержки и опережайте события с помощью интеллектуального планирования на основе искусственного интеллекта.",
  },
  {
    id: 2,
    icon: ActivityCircle,
    title: "Центр для совместной работы в режиме реального времени",
    description:
      "Центр совместной работы в режиме реального времени: общайтесь, делитесь информацией и управляйте проектами вместе — всё в режиме реального времени.",
  },
  {
    id: 3,
    icon: ChartBar,
    title: "Умные аналитические данные",
    description:
      "Отслеживайте прогресс и повышайте производительность с помощью наглядной визуальной аналитики.",
  },
];

// TODO: добавить в hero секции изображение
// TODO: нужно фиксануть brands

const Home: NextPage = () => (
  <div style={{ display: "flex", flexDirection: "column", gap: "64px" }}>
    <section className={classes.hero}>
      <div className={classes.left}>
        <Text variant="display-lg">
          Простой инструмент управления проектами для управления чем угодно!
        </Text>
        <Text variant="body-lg">
          Обеспечьте синхронизацию всех проектов, клиентов и сроков выполнения
          из единого организованного пространства.
        </Text>
        <div className={classes.continue}>
          <Button trailingIcon={<Arrow />} textVariant="title-2xs" size="large">
            Начните отсюда. Это бесплатно
          </Button>
          <Text className={classes.note} variant="body-sm">
            Начните без оплаты
          </Text>
        </div>
        <div className={classes.scroll}>
          <IconHand />
          <Text variant="body-md">Скролльте чтобы увидеть возможности</Text>
        </div>
      </div>
      <div className={classes.rightSide}>
        {/* <Image
          width={760}
          height={720}
          alt="hero-image"
          src="/images/hero-image.jpg"
        /> */}
      </div>
      {/* <Wave className={classes.wave} /> */}
    </section>

    <section className={classes.brands}>
      <div className={classes.content}>
        <Text className={classes.brandTitle} variant="title-md">
          Доверяют самые крупные бизнесы мира!
        </Text>
        <div className={classes.brandsIcons}>
          {icons.map((item) => {
            const IconComponent = item.icon;
            return (
              <div key={item.id}>
                <IconComponent />
              </div>
            );
          })}
        </div>
      </div>
    </section>
    <section className={classes.features}>
      <Text className={classes.featuresTitle} variant="display-lg">
        Главные преимущества
      </Text>
      <Text align="center" className={classes.featuersText} variant="body-lg">
        Откройте для себя мощные инструменты, которые сделают управление
        проектами проще, быстрее и эффективнее с точки зрения сотрудничества.
      </Text>
      <div className={classes.cards}>
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <div key={feature.id} className={classes.card}>
              <div className={classes.iconWrapper}>
                <IconComponent width={48} height={48} />
              </div>
              <Text
                className={classes.cardTitle}
                align="center"
                variant="title-sm"
              >
                {feature.title}
              </Text>
              <Text
                className={classes.cardDescription}
                align="center"
                variant="headline-xs"
              >
                {feature.description}
              </Text>
            </div>
          );
        })}
      </div>
    </section>
    <section className={classes.workTogether}>
      <div className={classes.imageWrapper}>
        <Image
          src="/images/work-together.jpg"
          alt="work together"
          fill
          className={classes.image}
        />
      </div>
      <div className={classes.content}>
        <Text variant="display-lg">Работайте вместе</Text>
        <Text variant="body-lg">
          Сотрудничайте в режиме реального времени, обменивайтесь файлами, и
          пусть Ordo AI поможет вашей команде оставаться организованной и
          продуктивной.
        </Text>
        <Button size="large">Начать работу</Button>
      </div>
    </section>
  </div>
);

export default Home;
