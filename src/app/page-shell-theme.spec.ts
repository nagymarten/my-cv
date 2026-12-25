// @ts-ignore: the build reads the page as text
import shell from '../index.html' with { loader: 'text' };

describe('The page before the app runs', () => {
  const parse = () => new DOMParser().parseFromString(shell, 'text/html');

  afterEach(() => {
    localStorage.removeItem('isDarkMode');
    document.documentElement.classList.remove('my-app-dark');
  });

  it('is light without JavaScript, so it can be read and printed', () => {
    expect(parse().documentElement.classList.contains('my-app-dark')).toBeFalse();
  });

  it('turns dark before the first paint for a visitor who chose dark', () => {
    localStorage.setItem('isDarkMode', 'true');

    new Function(parse().querySelector('script')!.textContent!)();

    expect(document.documentElement.classList.contains('my-app-dark')).toBeTrue();
  });
});
