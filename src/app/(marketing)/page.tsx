import { Button, Reveal, Text } from "@/shared/ui";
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
import clsx from "clsx";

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
    title: "Умные аналитические данные и статистика",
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
        <Reveal appereanceFrom="right">
          <Text variant="display-lg">
            Простой инструмент управления проектами для управления чем угодно!
          </Text>
        </Reveal>
        <Reveal>
          <Text variant="body-lg">
            Обеспечьте синхронизацию всех проектов, клиентов и сроков выполнения
            из единого организованного пространства.
          </Text>
        </Reveal>
        <Reveal>
          {" "}
          <div className={classes.continue}>
            <Button
              trailingIcon={<Arrow />}
              textVariant="title-2xs"
              size="large"
            >
              Начните отсюда. Это бесплатно
            </Button>
            <Text className={classes.note} variant="body-sm">
              Начните без оплаты
            </Text>
          </div>
        </Reveal>
        <Reveal>
          <div className={classes.scroll}>
            <IconHand />
            <Text variant="body-md">Скролльте чтобы увидеть возможности</Text>
          </div>
        </Reveal>
      </div>
      <Reveal appereanceFrom="right">
        <div className={classes.imageWrapper}>
          <img
            width={760}
            height={720}
            alt="hero-image"
            src="/images/hero-image.png"
            className={classes.image}
          />
        </div>
      </Reveal>
      {/* <Wave className={classes.wave} /> */}
    </section>

    <section className={classes.brands}>
      <Reveal>
        <div className={classes.content}>
          <Text className={classes.brandTitle} variant="title-md">
            Доверяют самые крупные бизнесы мира!
          </Text>

          <div className={classes.marqueeContainer}>
            <div className={classes.brandsIcons}>
              {[...icons, ...icons].map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={`${item.id}-${index}`}>
                    <IconComponent />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
    <section className={classes.features}>
      <Reveal>
        <Text className={classes.featuresTitle} variant="display-lg">
          Главные преимущества
        </Text>
      </Reveal>
      <Reveal>
        <Text align="center" className={classes.featuersText} variant="body-lg">
          Откройте для себя мощные инструменты, которые сделают управление
          проектами проще, быстрее и эффективнее с точки зрения сотрудничества.
        </Text>
      </Reveal>
      <div className={classes.cards}>
        {features.map((feature) => {
          const IconComponent = feature.icon;
          return (
            <Reveal
              appereanceFrom={
                feature.id === 1 ? "left" : feature.id === 2 ? "top" : "right"
              }
              key={feature.id}
            >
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
            </Reveal>
          );
        })}
      </div>
    </section>
    <section className={classes.workTogether}>
      <Reveal appereanceFrom="left">
        <div className={classes.imageWrapper}>
          <img
            src="/images/work-together.png"
            alt="work together"
            // fill
            className={classes.image}
          />
        </div>
      </Reveal>
      <div className={classes.content}>
        <Reveal appereanceFrom="right">
          <Text variant="display-lg">Работайте вместе</Text>
        </Reveal>
        <Reveal appereanceFrom="right">
          <Text variant="body-lg">
            Сотрудничайте в режиме реального времени, обменивайтесь файлами, и
            пусть Ordo AI поможет вашей команде оставаться организованной и
            продуктивной.
          </Text>
        </Reveal>
        <Reveal>
          <Button size="large">Начать работу</Button>
        </Reveal>
      </div>
    </section>

    <section className={classes.stats}>
      <div className={classes.statsImage}>
        <Reveal appereanceFrom="left">
          <img
            src="/images/project-progress.png"
            alt="work together"
            className={classes.image}
          />
        </Reveal>
      </div>
      <div className={classes.content}>
        <Reveal appereanceFrom="right">
          <Text variant="display-lg">
            Удобное управление ходом выполнения вашего проекта.
          </Text>
        </Reveal>
        <Reveal appereanceFrom="right">
          <Text variant="body-lg">
            Больше никаких разрозненных инструментов или отсутствующих
            обновлений. С помощью этой платформы вы можете отслеживать ход
            проекта, управлять задачами и сотрудничать со своей командой — все в
            одном месте. Оставайтесь организованными, сохраняйте концентрацию и
            уверенно продвигайте свой проект вперед.
          </Text>
        </Reveal>
        <div className={classes.info}>
          <div>
            <Text variant="label-lg">900+</Text>
            <Text variant="body-md">Активных пользователей</Text>
          </div>

          <div>
            <Text variant="label-lg">250+</Text>
            <Text variant="body-md">Дизайн команд</Text>
          </div>

          <div>
            <Text variant="label-lg">1200+</Text>
            <Text variant="body-md">Скачиваний</Text>
          </div>
        </div>
        <Reveal>
          <Button size="large">Подробнее</Button>
        </Reveal>
      </div>
    </section>

    <section className={classes.integration}>
      <Reveal appereanceFrom="top">
        <Text variant="title-xs" className={classes.first}>
          ИНТЕГРАЦИЯ
        </Text>
      </Reveal>
      <Reveal appereanceFrom="top">
        <Text variant="display-sm" className={classes.second}>
          Управление задачами <br /> на одной платформе.
        </Text>
      </Reveal>
      <Reveal appereanceFrom="bottom">
        <Text className={classes.third}>
          Ordo отлично работает с инструментами,
          <br /> уже имеющимися на вашей платформе.
        </Text>
      </Reveal>
      <img
        src={"images/integration.png"}
        className={classes.integrationImage}
      />
    </section>
  </div>
);

export default Home;
