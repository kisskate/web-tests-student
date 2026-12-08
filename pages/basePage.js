export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async open(path = '/') {
    const options = { waitUntil: 'domcontentloaded' };
    try {
      await this.page.goto(path, options);
    } catch (error) {
      if (!error.message.includes('net::ERR_TIMED_OUT')) throw error;
      await this.page.goto(path, options);
    }
  }
}
