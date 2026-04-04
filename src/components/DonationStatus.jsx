import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

function DonationStatus() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const reference = searchParams.get('ref');

  const [status, setStatus] = useState('PENDING');
  const [donation, setDonation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pollingCount, setPollingCount] = useState(0);

  useEffect(() => {
    if (!reference) {
      navigate('/');
      return;
    }

    let intervalId = null;
    let timeoutId = null;
    let isActive = true;

    // Poll every 3 seconds for status
    const pollStatus = async () => {
      if (!isActive) return;

      try {
        const response = await axios.get(`${API_URL}/api/donations/status/${reference}`);

        if (!isActive) return;

        setDonation(response.data);
        setStatus(response.data.status);
        setLoading(false);

        console.log('Polling status:', response.data.status);

        // Stop polling if transaction is complete (SUCCESS or FAILED)
        if (response.data.status === 'SUCCESS' || response.data.status === 'FAILED') {
          if (intervalId) {
            clearInterval(intervalId);
            console.log('Polling stopped - transaction complete:', response.data.status);
          }
        }

        setPollingCount(prev => prev + 1);
      } catch (err) {
        console.error('Error fetching status:', err);
        if (isActive) {
          setError('Erreur lors de la vérification du statut');
          setLoading(false);
        }
      }
    };

    // Initial fetch
    pollStatus();

    // Set up polling
    intervalId = setInterval(pollStatus, 3000);
    console.log('Polling started, interval:', intervalId);

    // Cleanup: stop polling after 5 minutes (100 polls * 3 seconds)
    timeoutId = setTimeout(() => {
      clearInterval(intervalId);
      setError('Le délai de vérification a expiré. Veuillez vérifier le statut manuellement.');
    }, 300000); // 5 minutes

    return () => {
      isActive = false;
      if (intervalId) clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
      console.log('Polling cleanup');
    };
  }, [reference, navigate]);

  const getStatusIcon = () => {
    switch (status) {
      case 'SUCCESS':
        return (
          <svg className="mx-auto h-24 w-24 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case 'FAILED':
        return (
          <svg className="mx-auto h-24 w-24 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return (
          <div className="mx-auto h-24 w-24 relative">
            <svg className="animate-spin h-24 w-24 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        );
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'SUCCESS':
        return {
          title: 'Paiement réussi!',
          message: 'Merci pour votre généreuse donation. Votre contribution nous aide énormément!',
          color: 'text-green-600 dark:text-green-400'
        };
      case 'FAILED':
        return {
          title: 'Paiement échoué',
          message: donation?.reason || donation?.message || 'La transaction a été annulée ou a échoué.',
          color: 'text-red-600 dark:text-red-400'
        };
      default:
        return {
          title: 'En attente de confirmation...',
          message: 'Veuillez vérifier votre téléphone et confirmer le paiement. Cette page se mettra à jour automatiquement.',
          color: 'text-blue-600 dark:text-blue-400'
        };
    }
  };

  if (loading && !donation) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <svg className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-gray-600 dark:text-gray-300">Chargement...</p>
        </div>
      </div>
    );
  }

  const statusInfo = getStatusMessage();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
        <div className="text-center">
          {/* Status Icon */}
          <div className="mb-6">
            {getStatusIcon()}
          </div>

          {/* Status Title */}
          <h2 className={`text-3xl font-bold mb-4 ${statusInfo.color}`}>
            {statusInfo.title}
          </h2>

          {/* Status Message */}
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            {statusInfo.message}
          </p>

          {/* Transaction Details */}
          {donation && (
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6 mb-6 text-left">
              <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Détails de la transaction
              </h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Référence:</span>
                  <span className="font-mono text-sm text-gray-900 dark:text-white">{donation.external_id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Montant:</span>
                  <span className="font-bold text-xl text-gray-900 dark:text-white">
                    {donation.amount.toLocaleString()} XAF
                  </span>
                </div>
                {donation.donor_name && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Nom:</span>
                    <span className="text-gray-900 dark:text-white">{donation.donor_name}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Téléphone:</span>
                  <span className="text-gray-900 dark:text-white">{donation.donor_phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Statut:</span>
                  <span className={`font-semibold ${
                    status === 'SUCCESS' ? 'text-green-600 dark:text-green-400' :
                    status === 'FAILED' ? 'text-red-600 dark:text-red-400' :
                    'text-yellow-600 dark:text-yellow-400'
                  }`}>
                    {status}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Pending Status - Show Phone Instructions */}
          {status === 'PENDING' && (
            <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mb-6">
              <div className="flex items-start">
                <svg className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
                <div className="text-left">
                  <p className="font-semibold text-blue-900 dark:text-blue-200 mb-2">
                    Vérifiez votre téléphone
                  </p>
                  <p className="text-sm text-blue-800 dark:text-blue-300">
                    Un message de confirmation a été envoyé à votre téléphone Mobile Money / Orange Money.
                    Entrez votre code PIN pour confirmer le paiement.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="bg-yellow-50 dark:bg-yellow-900/30 border border-yellow-200 dark:border-yellow-700 rounded-lg p-4 mb-6">
              <p className="text-yellow-800 dark:text-yellow-300">{error}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            {status === 'SUCCESS' && (
              <button
                onClick={() => navigate('/')}
                className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Retour à l'accueil
              </button>
            )}

            {status === 'FAILED' && (
              <>
                <button
                  onClick={() => navigate('/#donation')}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Réessayer
                </button>
                <button
                  onClick={() => navigate('/')}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  Retour à l'accueil
                </button>
              </>
            )}

            {status === 'PENDING' && (
              <button
                onClick={() => navigate('/')}
                className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Revenir plus tard
              </button>
            )}
          </div>

          {/* Polling Indicator */}
          {status === 'PENDING' && (
            <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">
              <p>Vérification automatique en cours...</p>
              <div className="flex items-center justify-center mt-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DonationStatus;
