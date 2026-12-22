"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/site/use-motion";
import { TiloCar, type Stage } from "./tilo-car";

/*
  The prototype's own car scene, running on the page: choose a model and it drives in.
  With "Pause all motion" or reduced motion the car changes without moving.
*/
const CARS = [
  { model: "Camry", name: "Toyota Camry", body: "Saloon" },
  { model: "Picanto", name: "Kia Picanto", body: "Hatchback" },
  { model: "RAV4", name: "Toyota RAV4", body: "SUV" },
  { model: "Land Cruiser", name: "Toyota Land Cruiser", body: "4x4" },
];

export function TiloStage() {
  const host = useRef<HTMLDivElement>(null);
  const stage = useRef<Stage | null>(null);
  const { userPaused, reduced } = useMotion();
  const [car, setCar] = useState(CARS[0]);

  useEffect(() => {
    if (!host.current) return;
    stage.current = TiloCar.banner(host.current);
    stage.current.show(CARS[0].model, true);
  }, []);

  return (
    <figure className="tl-stage">
      <fieldset className="tl-stage-pick">
        <legend>Choose a car</legend>
        <div>
          {CARS.map((c) => (
            <label key={c.model}>
              <input
                type="radio"
                name="tl-car"
                checked={c.model === car.model}
                onChange={() => {
                  setCar(c);
                  stage.current?.show(c.model, userPaused || reduced);
                }}
              />
              <span>{c.name}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div ref={host} className="tl-stage-scene" role="img" aria-label={`Drawn car in a city scene at sunset: ${car.body} shape`} />
      <figcaption>The scene from the prototype, running on this page. {car.name} uses the {car.body === "SUV" || car.body === "4x4" ? car.body : car.body.toLowerCase()} shape.</figcaption>
    </figure>
  );
}
