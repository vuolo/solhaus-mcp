export class SolhausError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class InvalidInputError extends SolhausError {}

export class InvalidMintError extends InvalidInputError {}

export class UrlRejectedError extends SolhausError {}
