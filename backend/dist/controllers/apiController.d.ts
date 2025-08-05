import { Request, Response } from 'express';
export declare const getRandomCat: (req: Request, res: Response) => Promise<void>;
export declare const getRandomDog: (req: Request, res: Response) => Promise<void>;
export declare const getCatBreeds: (req: Request, res: Response) => Promise<void>;
export declare const getDogBreeds: (req: Request, res: Response) => Promise<void>;
export declare const getCatDetails: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const getDogDetails: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=apiController.d.ts.map