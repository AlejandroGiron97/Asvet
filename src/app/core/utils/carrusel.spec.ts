import { EnvironmentInjector, createEnvironmentInjector, runInInjectionContext } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { crearCarrusel } from './carrusel';
import { VENTANA } from './ventana';

describe('crearCarrusel', () => {
  let injector: EnvironmentInjector;

  function crear(menosMovimiento = false) {
    const ventana = { matchMedia: () => ({ matches: menosMovimiento }) };
    injector = createEnvironmentInjector([{ provide: VENTANA, useValue: ventana }], TestBed.inject(EnvironmentInjector));
    return runInInjectionContext(injector, () => crearCarrusel(3));
  }

  beforeEach(() => jasmine.clock().install());
  afterEach(() => jasmine.clock().uninstall());

  it('da la vuelta en ambos sentidos', () => {
    const carrusel = crear();
    carrusel.anterior();
    expect(carrusel.indice()).toBe(2);
    carrusel.siguiente();
    expect(carrusel.indice()).toBe(0);
  });

  it('avanza solo, se pausa y se detiene al destruirse', () => {
    const carrusel = crear();
    jasmine.clock().tick(5000);
    expect(carrusel.indice()).toBe(1);

    carrusel.alternarPausa();
    jasmine.clock().tick(20000);
    expect(carrusel.indice()).toBe(1);

    carrusel.alternarPausa();
    injector.destroy();
    jasmine.clock().tick(20000);
    expect(carrusel.indice()).toBe(1);
  });

  it('empieza en pausa si el usuario prefiere menos movimiento', () => {
    expect(crear(true).pausado()).toBeTrue();
  });
});
