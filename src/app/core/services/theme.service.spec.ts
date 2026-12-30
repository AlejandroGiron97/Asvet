import { esDeNoche } from './theme.service';

describe('esDeNoche', () => {
  it('es de noche de 6 p. m. a 6 a. m.', () => {
    expect([18, 23, 0, 5].every(esDeNoche)).toBeTrue();
    expect([6, 12, 17].some(esDeNoche)).toBeFalse();
  });
});
