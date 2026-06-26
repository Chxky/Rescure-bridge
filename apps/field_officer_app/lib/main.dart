import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => SyncEngine()),
        ChangeNotifierProvider(create: (_) => AuthProvider()),
      ],
      child: const FieldOfficerApp(),
    ),
  );
}

class AuthProvider extends ChangeNotifier {
  bool _isAuthenticated = false;
  bool get isAuthenticated => _isAuthenticated;

  void login() {
    _isAuthenticated = true;
    notifyListeners();
  }
}

class SyncEngine extends ChangeNotifier {
  int _pendingTasks = 0;
  bool _isSyncing = false;

  int get pendingTasks => _pendingTasks;
  bool get isSyncing => _isSyncing;

  void addTask() {
    _pendingTasks++;
    notifyListeners();
  }

  Future<void> syncNow() async {
    if (_pendingTasks == 0) return;
    _isSyncing = true;
    notifyListeners();
    // Simulate network delay and sqflite queue processing
    await Future.delayed(const Duration(seconds: 3));
    _pendingTasks = 0;
    _isSyncing = false;
    notifyListeners();
  }
}

class FieldOfficerApp extends StatelessWidget {
  const FieldOfficerApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'RescueBridge Officer',
      theme: ThemeData(
        primaryColor: const Color(0xFF1E3A8A), // Deep high contrast blue
        scaffoldBackgroundColor: const Color(0xFFF8FAFC),
        textTheme: GoogleFonts.interTextTheme().copyWith(
          displayLarge: GoogleFonts.inter(fontSize: 32, fontWeight: FontWeight.bold, color: const Color(0xFF0F172A)),
          bodyLarge: GoogleFonts.inter(fontSize: 20, color: const Color(0xFF1E293B)),
          bodyMedium: GoogleFonts.inter(fontSize: 18, color: const Color(0xFF334155)),
        ),
        appBarTheme: const AppBarTheme(
          backgroundColor: Color(0xFF1E3A8A),
          elevation: 0,
          centerTitle: true,
          titleTextStyle: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.white, letterSpacing: 1.1),
        ),
        elevatedButtonTheme: ElevatedButtonThemeData(
          style: ElevatedButton.styleFrom(
            backgroundColor: const Color(0xFF1E3A8A),
            foregroundColor: Colors.white,
            padding: const EdgeInsets.symmetric(vertical: 24, horizontal: 24),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            textStyle: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700),
            elevation: 6,
          ),
        ),
        inputDecorationTheme: InputDecorationTheme(
          filled: true,
          fillColor: Colors.white,
          border: OutlineInputBorder(borderRadius: BorderRadius.circular(16), borderSide: BorderSide.none),
          contentPadding: const EdgeInsets.all(24),
          labelStyle: const TextStyle(fontSize: 18, color: Color(0xFF666666)),
        ),
      ),
      home: Consumer<AuthProvider>(
        builder: (context, auth, _) {
          return auth.isAuthenticated ? const OfficerDashboard() : const LoginScreen();
        },
      ),
    );
  }
}

class LoginScreen extends StatefulWidget {
  const LoginScreen({Key? key}) : super(key: key);

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _pinController = TextEditingController();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        decoration: const BoxDecoration(
          gradient: LinearGradient(
            colors: [Color(0xFF0F2027), Color(0xFF203A43), Color(0xFF2C5364)],
            begin: Alignment.topLeft,
            end: Alignment.bottomRight,
          ),
        ),
        child: SafeArea(
          child: SingleChildScrollView(
          padding: const EdgeInsets.all(24.0),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              const SizedBox(height: 60),
              Center(
                child: Image.asset(
                  'assets/flag.png',
                  width: 120,
                  errorBuilder: (context, error, stackTrace) => const Icon(Icons.flag, size: 80, color: Color(0xFF1E3A8A)),
                ),
              ),
              const SizedBox(height: 24),
              Text(
                'Department of Civil Protection',
                style: Theme.of(context).textTheme.bodyLarge?.copyWith(fontWeight: FontWeight.bold, color: Colors.white70),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 8),
              Text(
                'Officer Portal',
                style: Theme.of(context).textTheme.displayLarge?.copyWith(color: Colors.white),
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 48),
              TextField(
                controller: _pinController,
                keyboardType: TextInputType.number,
                obscureText: true,
                style: const TextStyle(fontSize: 24, letterSpacing: 8),
                textAlign: TextAlign.center,
                decoration: const InputDecoration(
                  labelText: 'Secure PIN',
                  prefixIcon: Icon(Icons.lock, size: 32, color: Color(0xFF1E3A8A)),
                ),
              ),
              const SizedBox(height: 32),
              ElevatedButton(
                onPressed: () {
                  context.read<AuthProvider>().login();
                },
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF1E3A8A),
                  padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 16),
                ),
                child: const Text('Verify Credentials', style: TextStyle(fontSize: 18, color: Colors.white)),
              ),
              const SizedBox(height: 16),
              OutlinedButton(
                onPressed: () {
                  context.read<AuthProvider>().login();
                },
                style: OutlinedButton.styleFrom(
                  padding: const EdgeInsets.symmetric(horizontal: 40, vertical: 16),
                  side: const BorderSide(color: Color(0xFF1E3A8A), width: 2),
                ),
                child: const Text('1-Click Demo Access', style: TextStyle(fontSize: 18, color: Color(0xFF1E3A8A), fontWeight: FontWeight.bold)),
              ),
              const SizedBox(height: 48),
              const Text(
                'Licensed under Pardon Mahara Nextlytech\nContact: +27 60 670 3346',
                textAlign: TextAlign.center,
                style: TextStyle(color: Colors.white54, fontSize: 14, height: 1.5),
              ),
            ],
          ),
        ),
      ),
      ),
    );
  }
}

class OfficerDashboard extends StatelessWidget {
  const OfficerDashboard({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Field Operations'),
        actions: [
          Consumer<SyncEngine>(
            builder: (context, syncEngine, _) {
              return Stack(
                alignment: Alignment.center,
                children: [
                  IconButton(
                    icon: syncEngine.isSyncing 
                        ? const SizedBox(width: 24, height: 24, child: CircularProgressIndicator(color: Colors.white, strokeWidth: 3)) 
                        : const Icon(Icons.cloud_sync, size: 32),
                    onPressed: () => syncEngine.syncNow(),
                  ),
                  if (syncEngine.pendingTasks > 0 && !syncEngine.isSyncing)
                    Positioned(
                      right: 8,
                      top: 8,
                      child: Container(
                        padding: const EdgeInsets.all(4),
                        decoration: const BoxDecoration(color: Colors.redAccent, shape: BoxShape.circle),
                        child: Text('${syncEngine.pendingTasks}', style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold)),
                      ),
                    )
                ],
              );
            },
          )
        ],
      ),
      body: Column(
        children: [
          Container(
            width: double.infinity,
            height: 250,
            decoration: const BoxDecoration(
              borderRadius: BorderRadius.only(bottomLeft: Radius.circular(32), bottomRight: Radius.circular(32)),
              image: DecorationImage(
                image: NetworkImage('https://images.unsplash.com/photo-1588661664324-f7b557551065?auto=format&fit=crop&w=800&q=80'), // Rescue/rugged offroad/outdoors style
                fit: BoxFit.cover,
              ),
            ),
            child: Container(
              padding: const EdgeInsets.all(32),
              decoration: BoxDecoration(
                borderRadius: const BorderRadius.only(bottomLeft: Radius.circular(32), bottomRight: Radius.circular(32)),
                gradient: LinearGradient(
                  begin: Alignment.topCenter,
                  end: Alignment.bottomCenter,
                  colors: [Colors.transparent, const Color(0xFF1E3A8A).withOpacity(0.95)],
                ),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.end,
                children: [
                  const Text('Chimanimani District', style: TextStyle(color: Colors.white70, fontSize: 18, fontWeight: FontWeight.w600)),
                  const SizedBox(height: 8),
                  const Text('Ward 12 Officer', style: TextStyle(fontSize: 32, fontWeight: FontWeight.bold, color: Colors.white)),
                  const SizedBox(height: 24),
                  Consumer<SyncEngine>(
                    builder: (context, syncEngine, _) {
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.15), borderRadius: BorderRadius.circular(12), border: Border.all(color: Colors.white.withOpacity(0.2))),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Icon(syncEngine.pendingTasks > 0 ? Icons.wifi_off : Icons.wifi, color: syncEngine.pendingTasks > 0 ? Colors.orangeAccent : Colors.greenAccent),
                            const SizedBox(width: 12),
                            Text(syncEngine.pendingTasks > 0 ? 'Offline - ${syncEngine.pendingTasks} Pending' : 'Online & Synced', style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
                          ],
                        ),
                      );
                    },
                  ),
                ],
              ),
            ),
          ),
          Expanded(
            child: GridView.count(
              crossAxisCount: 2,
              padding: const EdgeInsets.all(24),
              mainAxisSpacing: 24,
              crossAxisSpacing: 24,
              childAspectRatio: 0.9,
              children: [
                _buildActionCard(context, 'Evacuation', Icons.directions_run_rounded, const Color(0xFFD32F2F), null),
                _buildActionCard(context, 'Check-in', Icons.verified_user_rounded, const Color(0xFF388E3C), null),
                _buildActionCard(context, 'Damage', Icons.broken_image_rounded, const Color(0xFFF57C00), const ReportDamageScreen()),
                _buildActionCard(context, 'Aid Scan', Icons.qr_code_scanner_rounded, const Color(0xFF1976D2), null),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildActionCard(BuildContext context, String title, IconData icon, Color color, Widget? route) {
    return Material(
      color: Colors.white,
      borderRadius: BorderRadius.circular(24),
      elevation: 4,
      shadowColor: color.withOpacity(0.4),
      child: InkWell(
        borderRadius: BorderRadius.circular(24),
        onTap: () {
          if (route != null) {
            Navigator.push(context, MaterialPageRoute(builder: (_) => route));
          } else {
            context.read<SyncEngine>().addTask();
            ScaffoldMessenger.of(context).showSnackBar(SnackBar(
              content: Text('$title saved offline.', style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              backgroundColor: color,
              behavior: SnackBarBehavior.floating,
            ));
          }
        },
        child: Container(
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(24),
            border: Border.all(color: color.withOpacity(0.2), width: 2),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                padding: const EdgeInsets.all(20),
                decoration: BoxDecoration(color: color.withOpacity(0.1), shape: BoxShape.circle),
                child: Icon(icon, size: 56, color: color),
              ),
              const SizedBox(height: 20),
              Text(title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 22, color: Color(0xFF1E293B))),
            ],
          ),
        ),
      ),
    );
  }
}

class ReportDamageScreen extends StatefulWidget {
  const ReportDamageScreen({Key? key}) : super(key: key);

  @override
  State<ReportDamageScreen> createState() => _ReportDamageScreenState();
}

class _ReportDamageScreenState extends State<ReportDamageScreen> {
  bool _isLocating = false;
  bool _hasLocation = false;
  bool _hasPhoto = false;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Official Damage Report', style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.white)),
        backgroundColor: const Color(0xFF1E3A8A),
        centerTitle: true,
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            const Text('Submit official damage assessment for District DCP Sync. Ensure GPS is highly accurate.', style: TextStyle(fontSize: 18)),
            const SizedBox(height: 32),
            
            // Photo Section
            Container(
              height: 200,
              decoration: BoxDecoration(
                color: Colors.grey[300],
                borderRadius: BorderRadius.circular(16),
                border: Border.all(color: Colors.grey[400]!),
              ),
              child: _hasPhoto 
                ? const Center(child: Icon(Icons.check_circle, color: Colors.green, size: 64))
                : Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(Icons.camera_alt, size: 64, color: Colors.grey),
                      const SizedBox(height: 16),
                      ElevatedButton(
                        onPressed: () => setState(() => _hasPhoto = true),
                        child: const Text('Capture Image'),
                      )
                    ],
                  ),
            ),
            const SizedBox(height: 24),
            
            // Location Section
            ListTile(
              contentPadding: EdgeInsets.zero,
              leading: const Icon(Icons.my_location, size: 32),
              title: const Text('GPS Location', style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
              subtitle: Text(_hasLocation ? 'Location Acquired: -19.82, 32.85' : 'Location Required', style: const TextStyle(fontSize: 16)),
              trailing: _isLocating 
                  ? const CircularProgressIndicator() 
                  : _hasLocation 
                      ? const Icon(Icons.check, color: Colors.green, size: 32)
                      : ElevatedButton(
                          onPressed: () async {
                            setState(() => _isLocating = true);
                            await Future.delayed(const Duration(seconds: 2));
                            setState(() {
                              _isLocating = false;
                              _hasLocation = true;
                            });
                          },
                          child: const Text('Locate'),
                        ),
            ),
            const SizedBox(height: 48),
            ElevatedButton(
              onPressed: (_hasLocation && _hasPhoto) ? () {
                context.read<SyncEngine>().addTask();
                Navigator.pop(context);
                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Report queued for offline sync!')));
              } : null,
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFFD32F2F)),
              child: const Text('Queue for Sync'),
            ),
          ],
        ),
      ),
    );
  }
}
