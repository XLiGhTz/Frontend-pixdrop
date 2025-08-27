import { useState } from 'react';
import { ArrowLeft, Copy, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/hooks/useCart';
import { toast } from '@/hooks/use-toast';

interface CheckoutProps {
  onBack: () => void;
}

export const Checkout = ({ onBack }: CheckoutProps) => {
  const { items, totalPrice, clearCart } = useCart();
  const [customerData, setCustomerData] = useState({
    name: '',
    email: '',
    phone: '',
    cep: '',
    address: '',
    number: '',
    complement: '',
    city: '',
    state: ''
  });
  const [pixCode] = useState('00020126580014BR.GOV.BCB.PIX013636a0b6a4-9b1c-4b8c-9c5d-1a2b3c4d5e6f520400005303986540567.895802BR5925PIXFLOW DROPSHIPPING LTDA6009SAO PAULO62070503***6304A1B2');
  const [orderCompleted, setOrderCompleted] = useState(false);
  const [orderId] = useState(() => `PXF${Date.now().toString().slice(-6)}`);

  const handleInputChange = (field: string, value: string) => {
    setCustomerData(prev => ({ ...prev, [field]: value }));
  };

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixCode);
    toast({
      title: "Código PIX copiado!",
      description: "Cole no seu app do banco para pagar.",
    });
  };

  const handleCompleteOrder = () => {
    setOrderCompleted(true);
    clearCart();
    toast({
      title: "Pedido confirmado!",
      description: `Pedido #${orderId} foi registrado com sucesso.`,
    });
  };

  if (orderCompleted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <CheckCircle className="h-16 w-16 text-success mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">Pedido Confirmado!</h1>
          <p className="text-muted-foreground mb-6">
            Seu pedido #{orderId} foi registrado com sucesso. 
            Você receberá um email de confirmação em breve.
          </p>
          <div className="bg-muted rounded-lg p-6 mb-6">
            <h3 className="font-semibold mb-2">Próximos passos:</h3>
            <ul className="text-sm space-y-1 text-left">
              <li>• Processamento do pagamento PIX (até 2 horas)</li>
              <li>• Preparação do pedido (1-2 dias úteis)</li>
              <li>• Envio e código de rastreamento por email</li>
              <li>• Entrega estimada: 7-15 dias úteis</li>
            </ul>
          </div>
          <Button onClick={onBack} size="lg">
            Continuar Comprando
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Finalizar Pedido</h1>
            <p className="text-muted-foreground">Complete seus dados para continuar</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Customer Data Form */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Dados Pessoais</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      value={customerData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">WhatsApp</Label>
                    <Input
                      id="phone"
                      value={customerData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={customerData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="seu@email.com"
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Endereço de Entrega</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="cep">CEP</Label>
                    <Input
                      id="cep"
                      value={customerData.cep}
                      onChange={(e) => handleInputChange('cep', e.target.value)}
                      placeholder="00000-000"
                    />
                  </div>
                  <div>
                    <Label htmlFor="city">Cidade</Label>
                    <Input
                      id="city"
                      value={customerData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      placeholder="Sua cidade"
                    />
                  </div>
                  <div>
                    <Label htmlFor="state">Estado</Label>
                    <Input
                      id="state"
                      value={customerData.state}
                      onChange={(e) => handleInputChange('state', e.target.value)}
                      placeholder="SP"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="address">Endereço</Label>
                  <Input
                    id="address"
                    value={customerData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Rua, avenida, etc."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="number">Número</Label>
                    <Input
                      id="number"
                      value={customerData.number}
                      onChange={(e) => handleInputChange('number', e.target.value)}
                      placeholder="123"
                    />
                  </div>
                  <div>
                    <Label htmlFor="complement">Complemento</Label>
                    <Input
                      id="complement"
                      value={customerData.complement}
                      onChange={(e) => handleInputChange('complement', e.target.value)}
                      placeholder="Apt, casa, etc."
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary & Payment */}
          <div className="space-y-6">
            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Resumo do Pedido</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <div className="flex-1">
                        <span className="text-sm">{item.name}</span>
                        <span className="text-muted-foreground ml-2">x{item.quantity}</span>
                      </div>
                      <span className="font-medium">
                        R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                      </span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Frete:</span>
                    <span className="text-success">Grátis</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-price">R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* PIX Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Pagamento PIX
                  <Badge className="bg-success text-white">Aprovação Instantânea</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-muted p-4 rounded-lg">
                  <p className="text-sm text-center mb-4">
                    Escaneie o QR Code ou copie o código PIX:
                  </p>
                  
                  {/* Mock QR Code */}
                  <div className="bg-white p-4 rounded-lg mx-auto w-48 h-48 flex items-center justify-center border-2 border-dashed">
                    <span className="text-muted-foreground text-sm text-center">
                      QR Code PIX
                      <br />
                      R$ {totalPrice.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Código PIX Copia e Cola:</Label>
                  <div className="flex gap-2">
                    <Input
                      value={pixCode}
                      readOnly
                      className="text-xs"
                    />
                    <Button onClick={copyPixCode} size="sm">
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg text-sm">
                  <h4 className="font-medium mb-2">Como pagar:</h4>
                  <ol className="space-y-1 text-muted-foreground">
                    <li>1. Abra o app do seu banco</li>
                    <li>2. Escolha a opção PIX</li>
                    <li>3. Escaneie o QR Code ou cole o código</li>
                    <li>4. Confirme o pagamento</li>
                  </ol>
                </div>

                <Button 
                  onClick={handleCompleteOrder}
                  size="lg" 
                  variant="buy" 
                  className="w-full"
                  disabled={!customerData.name || !customerData.email}
                >
                  Confirmar Pedido
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Ao confirmar, você concorda com nossos termos de uso
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};