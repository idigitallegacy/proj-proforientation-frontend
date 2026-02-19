import axios from 'axios';
import type {GameStep} from "../types/game-step.enum.ts";

interface IGetMeResponse {
    id: string;
    username: string;
    createdAt: string;
    updatedAt: string;
}

interface IGetProgressResponse {
    id: string;
    userId: string;
    gameStep: GameStep;
    updatedAt: string;
}

interface IRegisterRequest {
    username: string;
    password: string;
}

interface ILoginRequest {
    username: string;
    password: string;
}

interface IRegisterResponse {
    token: string;
}

interface ILoginResponse {
    token: string;
}

class BackendClient {
    private readonly client = axios.create({
        baseURL: import.meta.env.VITE_BACKEND_URL,
    })

    public async getMe(token: string): Promise<IGetMeResponse> {
        const { data } = await this.client.get<IGetMeResponse>('/users/me', {
            headers: {
                authorization: token,
            }
        });

        return data;
    }

    public async getProgress(token: string): Promise<IGetProgressResponse> {
        const { data } = await this.client.get<IGetProgressResponse>('/users/me/progress', {
            headers: {
                authorization: token,
            }
        });

        return data;
    }

    public async register(dto: IRegisterRequest): Promise<IRegisterResponse> {
        const { data } = await this.client.post<IRegisterResponse>('/users/register', dto);

        return data;
    }

    public async login(dto: ILoginRequest): Promise<ILoginResponse> {
        const { data } = await this.client.post<IRegisterResponse>('/users/login', dto);

        return data;
    }

    public async updateProgressStep(token: string): Promise<IGetProgressResponse> {
        const { data } = await this.client.post<IGetProgressResponse>('/users/me/progress/next-step', null, {
            headers: {
                authorization: token,
            }
        });

        return data;
    }
}

export const backendClient = new BackendClient();