import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovRevenueassamApi implements ICredentialType {
        name = 'N8nDevApisetuGovRevenueassamApi';

        displayName = 'Apisetu Gov Revenueassam API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovRevenueassam/apisetu-gov-revenueassam.svg', dark: 'file:../nodes/ApisetuGovRevenueassam/apisetu-gov-revenueassam.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/revenueassam/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/revenueassam/v3',
                        description: 'The base URL of your Apisetu Gov Revenueassam API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
